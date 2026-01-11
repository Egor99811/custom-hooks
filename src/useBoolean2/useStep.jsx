import { useState } from "react";

export function Step() {
    const { step, next, previous, reset, setStep, hasNext, hasPrevious } = useStep(3);

    return (
        <div>
        <p>Step {step}</p>
        <button onClick={previous} disabled={!hasPrevious}>
            Previous
        </button>
        <button onClick={next} disabled={!hasNext}>
            Next
        </button>
        <button onClick={reset}>Reset</button>
        <button onClick={() => setStep(3)}>Go to step 3</button>
        </div>
    );
}

function useStep(maxStep) {
    const [step, setStep] = useState(1);
    const next = () => setStep((s) => Math.min(s + 1, maxStep));
    const previous = () => setStep((s) => Math.max(s - 1, 1));
    const reset = () => setStep(1);
    const hasNext = step < maxStep;
    const hasPrevious = step > 1;
    return {
        step,
        next,
        previous,
        reset,
        setStep,
        hasNext,
        hasPrevious
    }
}