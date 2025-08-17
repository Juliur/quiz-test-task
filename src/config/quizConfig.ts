import {
  QuestionCountry,
  QuestionAlbum,
  UploadScreen,
  PreviewScreen,
  TheEndScreen,
} from "@/components/steps";
import { QuizStepConfig, StepId } from "@/contexts/types";

export const quizConfig: QuizStepConfig[] = [
  {
    questionId: StepId.COUNTRY,
    component: QuestionCountry,
    options: [
      { value: "yes", label: "Yes, I'm from", dynamicLabel: true },
      { value: "no", label: "No, I'm from another country" },
    ],
    next: StepId.ALBUM,
  },
  {
    questionId: StepId.ALBUM,
    component: QuestionAlbum,
    options: [
      { value: "yes", label: "Yes, let’s begin", isDefault: true },
      { value: "no", label: "No, not interested yet" },
    ],
    next: { yes: StepId.UPLOAD, no: StepId.END },
  },
  {
    questionId: StepId.END,
    component: TheEndScreen,
    isFinal: true,
  },
  {
    questionId: StepId.UPLOAD,
    component: UploadScreen,
    next: StepId.PREVIEW,
  },
  {
    questionId: StepId.PREVIEW,
    component: PreviewScreen,
  },
];
