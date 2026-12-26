import { useState, useEffect } from "react";
import { Center, Text, VStack, useToast } from "@chakra-ui/react";
import useAppStore from "../../state-mgmt/appStore";
import { SurveyQuestion, IbadanBranch, SubmitSurveyResponseRequest } from "../../apiClient/survey.types";
import appToastConfig from "../../config/toastConfig";
import DropdownField from "../registration-form/input-fields/DropdownField";
import TextAreaField from "../registration-form/input-fields/TextAreaField";
import SurveyFormFooter from "./SurveyFormFooter";



interface Props {
    questions: SurveyQuestion[];
    branches: IbadanBranch[];
}

type SurveyFormData = {
    ibadanBranchId: number | null;
    answers: Record<number, string>;
}

const SurveyFormContent = ({
    questions,
    branches,
}: Props) => {
    const [formData, setFormData] = useState<SurveyFormData>({
        ibadanBranchId: null,
        answers: Object.fromEntries(
            questions.map(q => [q.questionId, ""])
        ),
    });

    const isFormValid =
        formData.ibadanBranchId !== null &&
        questions.every(q => formData.answers[q.questionId]?.trim() !== "");

    const handleAnswerChange = (questionId: number) => (value: string) => {
        setFormData(prev => ({
            ...prev,
            answers: {
                ...prev.answers,
                [questionId]: value,
            },
        }));
    };

    const submitSurvey = useAppStore(s => s.submitSurvey);
    const handleSubmit = () => {
        if (!isFormValid) return;
        if (isSubmitting) return;

        const reqBody: SubmitSurveyResponseRequest = {
            ibadanBranchId: formData.ibadanBranchId!,
            answers: questions.map(q => ({
                questionId: q.questionId,
                answer: formData.answers[q.questionId],
            })),
        };

        const branchName = branches.find(
            b => b.ibadanBranchId === formData.ibadanBranchId
        )!.ibadanBranchName;
    
        const questionTexts: Record<number, string> = Object.fromEntries(
            questions.map(q => [q.questionId, q.questionText])
        );
    
        submitSurvey(
            reqBody,
            branchName,
            questionTexts
        );
    };

    const toast = useToast();
    const submitStatus = useAppStore(s => s.submitSurveyStatus);
    const resetSubmitStatus = useAppStore(s => s.resetSubmitSurveyStatus);
    const isSubmitting = submitStatus.kind === 'awaiting response';

    useEffect(() => {
        switch (submitStatus.kind) {
            case 'success':
                toast({
                    ...appToastConfig,
                    description: 'feedback received!  😁',
                    status: "success",
                });
                setFormData({
                    ibadanBranchId: null,
                    answers: Object.fromEntries(
                        questions.map(q => [q.questionId, ""])
                    ),
                });
                resetSubmitStatus();
                break;
            case 'error':
                toast({
                    ...appToastConfig,
                    description: submitStatus.reason,
                    status: "error",
                });
                resetSubmitStatus();
                break;
        }
    }, [submitStatus]);

    return (
        <VStack
            gap={"16px"}
            h={"100%"}
            justifyContent={"center"}
        >
            <Center
                h={"64px"}
                px={"32px"}
            >
                <Text
                    textAlign={"center"}
                    color={"palette.room"}
                >
                    hello 👋, abundant lifer.<br/>we want to hear from you.
                </Text>
            </Center>
            <VStack
                gap={"24px"}
                justifyContent={"center"}
                opacity={isSubmitting ? 0.5 : 1}
                pointerEvents={isSubmitting ? "none" : "auto"}
                flex={1}
                mb={"32px"}
            >
                {questions.map(q => (
                    <TextAreaField
                        key={q.questionId}
                        label={q.questionText}
                        value={formData.answers[q.questionId]}
                        onValueChange={handleAnswerChange(q.questionId)}
                        placeholder="speak your mind..."
                    />
                ))}
                <DropdownField
                    label="your branch"
                    floatingLabel="branch"
                    options={branches.map(b => ({
                        id: b.ibadanBranchId,
                        label: b.ibadanBranchName,
                    }))}
                    selectedId={formData.ibadanBranchId}
                    onSelect={(id) => setFormData(prev => ({
                        ...prev,
                        ibadanBranchId: id,
                    }))}
                />
            </VStack>
            <SurveyFormFooter
                isSubmitting={isSubmitting}
                handleSubmit={handleSubmit}
                canSubmit={isFormValid}
            />
        </VStack>
    );
}

export default SurveyFormContent;