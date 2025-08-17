import { ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { QuizProvider } from "@/contexts/quizContext/quizContext";
import { quizConfig } from "@/config/quizConfig";
import { ProgressBarWrapper } from "@/components/common/progressBarWrapper";
import { QueryContext } from "@/contexts/queryContext/queryContext";

interface IQuizLayout {
  children: ReactNode;
}

export default function QuizLayout({ children }: IQuizLayout) {
  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <QueryContext>
        <QuizProvider quizConfig={quizConfig}>
          <ProgressBarWrapper>{children}</ProgressBarWrapper>
        </QuizProvider>
      </QueryContext>
    </ErrorBoundary>
  );
}
