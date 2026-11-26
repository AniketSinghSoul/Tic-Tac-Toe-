let boxes = document.querySelectorAll(".box");
let turn = document.getElementById("turn");
let restart = document.getElementById("restart");
let player = "X";
let gameOver = false;
boxes.forEach(function(box) {
    box.addEventListener("click", function() {
        if (box.innerText != "" || gameOver) {
            return;
        }

        box.innerText = player;

        if (
            (boxes[0].innerText == player && boxes[1].innerText == player && boxes[2].innerText == player) ||
            (boxes[3].innerText == player && boxes[4].innerText == player && boxes[5].innerText == player) ||
            (boxes[6].innerText == player && boxes[7].innerText == player && boxes[8].innerText == player)
        ) {
            turn.innerText = player + " Wins!";
            gameOver = true;
        }

        else if (
            (boxes[0].innerText == player && boxes[3].innerText == player && boxes[6].innerText == player) ||
            (boxes[1].innerText == player && boxes[4].innerText == player && boxes[7].innerText == player) ||
            (boxes[2].innerText == player && boxes[5].innerText == player && boxes[8].innerText == player)
        ) {
            turn.innerText = player + " Wins!";
            gameOver = true;
        }

        else if (
            (boxes[0].innerText == player && boxes[4].innerText == player && boxes[8].innerText == player) ||
            (boxes[2].innerText == player && boxes[4].innerText == player && boxes[6].innerText == player)
        ) {
            turn.innerText = player + " Wins!";
            gameOver = true;
        }
        else if ([...boxes].every(box => box.innerText != "")) {
            turn.innerText = "It's a Draw!";
            gameOver = true;
        }
        else {
            if (player == "X") {
                player = "O";
            }
            else {
                player = "X";
            }

            turn.innerText = player + "'s Turn";
        }

    });
});

restart.addEventListener("click", function() {

    boxes.forEach(function(box) {
        box.innerText = "";
    });
    player = "X";
    gameOver = false;
    turn.innerText = "X's Turn";
});
