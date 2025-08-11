import { Id } from "../../../../convex/_generated/dataModel";
import { CourseDetailPage } from "./CourseDetailPage";

interface Props {
  params: Promise<{ courseId: Id<"courses"> }>;
}

export default async function Page({ params }: Props) {
  const { courseId } = await params;
  return <CourseDetailPage courseId={courseId} />;
}
