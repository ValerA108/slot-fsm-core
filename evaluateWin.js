export function evaluateWin(data) {
    let win = 0, winWithoutFg = 0, freeWin = 0;
    data.tickets.forEach(element => {
        if (element.free) {
            freeWin += element.win
        }
        else {
            winWithoutFg += element.win
            if (!element.extra?.game ) {
                win += element.win
            }
        }
    });
    return { win, winWithoutFg, freeWin }
}
