import { ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from "@/components/common/errorFallback/errorFallback";
import { QuizProviders } from "@/providers/quizProviders";

interface IQuizLayout {
  children: ReactNode;
}

export default function QuizLayout({ children }: IQuizLayout) {
  return (
    <ErrorBoundary fallback={<ErrorFallback />}>
      <QuizProviders>{children}</QuizProviders>
    </ErrorBoundary>
  );
}
