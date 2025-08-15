import { ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { QuizProvider } from "@/context/quizContext";
import { quizConfig } from "@/config/quizConfig";
import { ProgressBarWrapper } from "@/components/common/progressBarWrapper";

interface IQuizLayout {
  children: ReactNode;
}

export default function QuizLayout({ children }: IQuizLayout) {
  return (
    <>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <QuizProvider quizConfig={quizConfig}>
          <ProgressBarWrapper>{children}</ProgressBarWrapper>
        </QuizProvider>
      </ErrorBoundary>
    </>
  );
}
