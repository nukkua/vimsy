"use client"

import { applyMotion, MOTIONS } from "@/utils/vim-motions";
import { useEffect, useReducer } from "react";

export type Lesson = {id: string; title: string; text: string; sequence: string[]};
const DURATION = 30;

type Status = "idle" | "playing" | "won" | "lost";

type State = {
    text: string;
    cursor: number;
    sequence: string[];
    targets: number[];
    targetIndex: number;
    score: number;
    streak: number;
    errors: number;
    timeLeft: number;
    status: Status;
};

type Action = 
    | { type: "start", text: string; sequence: string[]}
    | { type: "press", key: string; }
    | { type: "tick"; }
    | { type: "reset"; }

const initialState: State = {
    text: "",
    cursor: 0,
    targets: [],
    targetIndex: 0,
    score: 0,
    streak: 0,
    errors: 0,
    timeLeft: DURATION,
    status: "idle",
    sequence: [],
};


function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "start":
            return { ...initialState, text: action.text, sequence: action.sequence, targets: buildTargets(action.text, action.sequence), status: "playing" };
        case "reset":
            return initialState;
        case "tick":
            if (state.status !== "playing") return state;
        return state.timeLeft <= 1
            ? { ...state, timeLeft: 0, status: "lost" }
            : { ...state, timeLeft: state.timeLeft - 1 };
            case "press": {
                if (state.status !== "playing") return state;
                if (!MOTIONS.includes(action.key)) return state;

                const expected = state.sequence[state.targetIndex];
                if (action.key !== expected) return { ...state, errors: state.errors + 1 };

                const finished = state.targetIndex + 1 >= state.sequence.length;
                return {
                    ...state,
                    cursor: state.targets[state.targetIndex],
                    targetIndex: state.targetIndex + 1,
                    streak: state.streak + 1,
                    score: state.score + 10 + state.streak * 5,
                    status: finished ? "won" : "playing",
                };
            }
    }
}

function buildTargets(text: string, sequence: string[]): number[] {
    const targets: number[] = [];
    let pos = 0;
    for(const key of sequence) {
        pos = applyMotion(text, pos, key);
        targets.push(pos);
    }
    return targets;
}

export function useVimGame(lesson: Lesson) {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        if (state.status !== "playing") return;
        const id = setInterval(() => dispatch({ type: "tick" }), 1000);
        return () => clearInterval(id);
    }, [state.status]);

    useEffect(() => {
        if (state.status !== "playing") return;
        function onKey(e: KeyboardEvent) {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            dispatch({ type: "press", key: e.key });
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [state.status]);

    function start() {
        dispatch({ type: "start", text: lesson.text, sequence: lesson.sequence});
    }

    return {
        ...state,
        target: state.targets[state.targetIndex] ?? -1,
        start,
        reset: () => dispatch({ type: "reset" }),
    };
}
