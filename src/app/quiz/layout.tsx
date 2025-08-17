import { ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { QuizProvider } from "@/contexts/quizContext/quizContext";
import { quizConfig } from "@/config/quizConfig";
import { ProgressBarWrapper } from "@/components/common/progressBarWrapper";
import { QueryContext } from "@/contexts/queryContext/queryContext";
import { ErrorFallback } from "@/components/common/errorFallback/errorFallback";

interface IQuizLayout {
  children: ReactNode;
}

export default function QuizLayout({ children }: IQuizLayout) {
  return (
    <ErrorBoundary fallback={<ErrorFallback />}>
      <QueryContext>
        <QuizProvider quizConfig={quizConfig}>
          <ProgressBarWrapper>{children}</ProgressBarWrapper>
        </QuizProvider>
      </QueryContext>
    </ErrorBoundary>
  );
}
