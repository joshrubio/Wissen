import { httpRouter, HttpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { Webhook } from "svix";
import {WebhookEvent} from "@clerk/nextjs/server";
import { api } from "./_generated/api";
import stripe from "../src/lib/stripe";
import resend from "../src/lib/resend";
import WelcomeEmail from "../src/emails/WelcomeEmail";

const http = httpRouter();

// This route handles Clerk webhooks for user creation events.
// It verifies the webhook signature and creates a user in Convex if the event is a user creation event.
// It uses the Clerk webhook secret to verify the signature and extracts user information from the event data
const clerkWebhook = httpAction (async (ctx, request) => {
    const webHookSecret = process.env.CLERK_WEBHOOK_SECRET;
    if (!webHookSecret) {
        throw new Error("CLERK_WEBHOOK_SECRET is not set");
    }

    const svix_id = request.headers.get("svix-id");
    const svix_signature = request.headers.get("svix-signature");
    const svix_timestamp = request.headers.get("svix-timestamp");
    
    if (!svix_id || !svix_signature || !svix_timestamp) {
        return new Response ("Error ocurred -- no svix headers", {
            status: 400
        });
    }
    const payload = await request.json();
    const body = JSON.stringify(payload);

    const wh = new Webhook(webHookSecret); 
    let evt: WebhookEvent;
    try {
        evt = wh.verify(body, {
            "svix-id": svix_id,
            "svix-timestamp": svix_timestamp,
            "svix-signature": svix_signature,
        }) as WebhookEvent;
    } catch (err) {
        console.log ("Error verifying webhook:", err);
        return new Response("Error ocurred",  {status: 400});
    }

    // Check if the event type is 'user.created'
    // If it is, extract the user information and create a user in Convex.
    const eventType = evt.type;

    if (eventType === "user.created") {
        const { id, email_addresses, first_name, last_name } = evt.data;
        const email = email_addresses[0]?.email_address;
        const name = `${first_name || ""} ${last_name || ""}`.trim();
    
    try {
        const customer = await stripe.customers.create ({
            email,
            name,
            metadata: { clerkId: id },
        })
        await ctx.runMutation(api.users.createUser, {
            email: email,
            name: name,
            clerkId: id,
            stripeCustomerId: customer.id,
    }); 
 
    if (process.env.NODE_ENV === "development") {
				const result = await resend.emails.send({
					from: "Wissen <onboarding@resend.dev>",
					to: email,
					subject: "Welcome to Wissen!",
					react: WelcomeEmail({ name, url: process.env.NEXT_PUBLIC_APP_URL! }),
				});
                  console.log("Email sent:", result); // Para debugging
			}
		} catch (error) {
			console.error("Error creating user in Convex", error);
			return new Response("Error creating user", { status: 500 });
		}
	}

    return new Response("Webhook processed", { status: 200 });
});

http.route({
    path:"/clerk-webhook",
    method:"POST",
    handler: clerkWebhook
})

export default http;
