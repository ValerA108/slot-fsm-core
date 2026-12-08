export class SpinMachine {
    #state = 'INIT';

    #transitions = {
        INIT: {
            READY: 'IDLE',
            RESUME_FREE: 'FREE_SPINS_INTRO',
            RESUME_BONUS: 'BONUS_PENDING'
        },
        IDLE: {
            SPIN: 'SPINNING'
        },
        SPINNING: {
            STOP: 'STOPPING',
            REELS_STOPPED: 'EVALUATING'
        },
        STOPPING: {
            REELS_STOPPED: 'EVALUATING'
        },
        EVALUATING: {
            EVAL_DONE: 'IDLE',
            BONUS_TRIGGERED: 'BONUS_PENDING',
            FREE_TRIGGERED: 'FREE_SPINS_INTRO'
        },
        FREE_SPINS_INTRO: {
            PLAY_CLICKED: 'FREE_SPINS_SPINNING'
        },
        FREE_SPINS_SPINNING: {
            REELS_STOPPED: 'FREE_SPINS_EVALUATING'
        },
        FREE_SPINS_EVALUATING: {
            FREE_SPIN_NEXT: 'FREE_SPINS_SPINNING',
            FREE_SPINS_DONE: 'FREE_SPINS_OUTRO'
        },
        FREE_SPINS_OUTRO: {
            OUTRO_DONE: 'IDLE'
        },
        BONUS_PENDING: {
            BONUS_STARTED: 'BONUS_PLAYING'
        },
        BONUS_PLAYING: {
            ALL_SHOTS_DONE: 'BONUS_OUTRO'
        },
        BONUS_OUTRO: {
            OUTRO_DONE: 'IDLE'
        }
    };
    #enter = {};
    #exit = {};

    get current() {
        return this.#state;
    }
    can(evt) {
        return Boolean(this.#transitions[this.#state]?.[evt]);
    }

    transition(evt) {
        const NEXT = this.#transitions[this.#state]?.[evt];
        if (!NEXT) {
            console.warn(`[SpinMachine] invalid: ${this.#state} --${evt}-->`);
            return false;
        }
        this.#exit[this.#state]?.();
        this.#state = NEXT;
        this.#enter[NEXT]?.();

        return true;
    }
    onEnter(state, fn) {
        this.#enter[state] = fn;
        return this;
    }
    onExit(state, fn)  {
        this.#exit[state] = fn;
        return this;
    }
}