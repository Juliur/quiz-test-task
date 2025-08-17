"use client";

import { Loader } from "@/components/common/loader";
import { ProgressBarWrapper } from "@/components/common/progressBarWrapper";
import { quizConfig } from "@/config/quizConfig";
import { QueryContext } from "@/contexts/queryContext/queryContext";
import { QuizProvider } from "@/contexts/quizContext/quizContext";
import { Suspense } from "react";

type IQuizProvidersProps = { children: React.ReactNode };

export function QuizProviders({ children }: IQuizProvidersProps) {
  return (
    <QueryContext>
      <QuizProvider quizConfig={quizConfig}>
        <Suspense fallback={<Loader />}>
          <ProgressBarWrapper>{children}</ProgressBarWrapper>
        </Suspense>
      </QuizProvider>
    </QueryContext>
  );
}
