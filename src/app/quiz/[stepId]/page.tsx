import { quizConfig } from "@/config/quizConfig";

export default async function QuizStepPage({
  params,
}: {
  params: Promise<{ stepId: string }>;
}) {
  const { stepId } = await params;
  const step = quizConfig.find((s) => s.questionId === stepId);

  if (!step) return <div>Step not found</div>;

  const StepComponent = step.component;
  return <StepComponent />;
}
