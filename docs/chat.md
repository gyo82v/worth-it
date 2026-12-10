////// src/providers/AdvancedEvaluationFlowProvider.tsx


import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useMemo,
    useState,
} from "react";

import type {
    AdvancedEvaluationPreferences,
    AdvancedEvaluationResult,
} from "@/types/advancedEvaluation";


interface AdvancedEvaluationFlowContextValue {
    preferences: AdvancedEvaluationPreferences | null;
    result: AdvancedEvaluationResult | null;

    setPreferences: (preferences: AdvancedEvaluationPreferences) => void;
    setResult: (result: AdvancedEvaluationResult) => void;

    clearPreferences: () => void;
    clearResult: () => void;
}


const AdvancedEvaluationFlowContext =
    createContext<AdvancedEvaluationFlowContextValue | null>(null);


export function AdvancedEvaluationFlowProvider({
    children,
}: {
    children: ReactNode;
}) {

    const [preferences, setPreferencesState] =
        useState<AdvancedEvaluationPreferences | null>(null);

    const [result, setResultState] =
        useState<AdvancedEvaluationResult | null>(null);


    const setPreferences = useCallback(
        (nextPreferences: AdvancedEvaluationPreferences) => {
            setPreferencesState(nextPreferences);
            setResultState(null);
        },
        []
    );


    const setResult = useCallback(
        (nextResult: AdvancedEvaluationResult) => {
            setResultState(nextResult);
        },
        []
    );


    const clearPreferences = useCallback(() => {
        setPreferencesState(null);
        setResultState(null);
    }, []);


    const clearResult = useCallback(() => {
        setResultState(null);
    }, []);


    const value = useMemo(
        () => ({
            preferences,
            result,
            setPreferences,
            setResult,
            clearPreferences,
            clearResult,
        }),
        [
            preferences,
            result,
            setPreferences,
            setResult,
            clearPreferences,
            clearResult,
        ]
    );


    return (
        <AdvancedEvaluationFlowContext.Provider value={value}>
            {children}
        </AdvancedEvaluationFlowContext.Provider>
    );
}


export function useAdvancedEvaluationFlow() {

    const context = useContext(AdvancedEvaluationFlowContext);

    if (!context) {
        throw new Error(
            "useAdvancedEvaluationFlow must be used within AdvancedEvaluationFlowProvider"
        );
    }

    return context;
}







