class Snake {
    body: { x: number; y: number }[];
    dx: number;
    dy: number;

    constructor() {
        this.body = [
            { x: 10, y: 10 },
            { x: 10, y: 11 },
            { x: 10, y: 12 },
        ];
        this.dx = 0;
        this.dy = -1;
    }

    move() {
        const head = { x: this.body[0].x + this.dx, y: this.body[0].y + this.dy };
        this.body.unshift(head);
    }

    grow() {
        const tail = this.body[this.body.length - 1];
        this.body.push(tail);
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = '#0f0';
        this.body.forEach(segment => {
            ctx.fillRect(segment.x * 20, segment.y * 20, 20, 20);
        });
    }
}

class Food {
    x: number;
    y: number;

    constructor() {
        this.x = Math.floor(Math.random() * 20);
        this.y = Math.floor(Math.random() * 20);
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = '#f00';
        ctx.fillRect(this.x * 20, this.y * 20, 20, 20);
    }
}

class Game {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    snake: Snake;
    food: Food;
    score: number;
    gameOver: boolean;

    constructor() {
        this.canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
        this.ctx = this.canvas.getContext('2d')!;
        this.snake = new Snake();
        this.food = new Food();
        this.score = 0;
        this.gameOver = false;

        document.addEventListener('keydown', this.handleKeyDown.bind(this));
    }

    handleKeyDown(event: KeyboardEvent) {
        const keyPressed = event.key;
        if (keyPressed === 'ArrowUp' && this.snake.dy === 0) {
            this.snake.dx = 0;
            this.snake.dy = -1;
        } else if (keyPressed === 'ArrowDown' && this.snake.dy === 0) {
            this.snake.dx = 0;
            this.snake.dy = 1;
        } else if (keyPressed === 'ArrowLeft' && this.snake.dx === 0) {
            this.snake.dx = -1;
            this.snake.dy = 0;
        } else if (keyPressed === 'ArrowRight' && this.snake.dx === 0) {
            this.snake.dx = 1;
            this.snake.dy = 0;
        }
    }

    update() {
        if (this.gameOver) {
            return;
        }

        this.snake.move();

        // Check for collision with food
        if (this.snake.body[0].x === this.food.x && this.snake.body[0].y === this.food.y) {
            this.score++;
            this.snake.grow();
            this.food = new Food();
        } else {
            this.snake.body.pop();
        }

        // Check for collision with walls
        if (
            this.snake.body[0].x < 0 ||
            this.snake.body[0].x >= 20 ||
            this.snake.body[0].y < 0 ||
            this.snake.body[0].y >= 20
        ) {
            this.gameOver = true;
        }

        // Check for collision with self
        for (let i = 1; i < this.snake.body.length; i++) {
            if (this.snake.body[0].x === this.snake.body[i].x && this.snake.body[0].y === this.snake.body[i].y) {
                this.gameOver = true;
            }
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.snake.draw(this.ctx);
        this.food.draw(this.ctx);

        if (this.gameOver) {
            this.ctx.fillStyle = '#fff';
            this.ctx.font = '40px Arial';
            this.ctx.fillText('Game Over', 100, 200);
        }

        this.ctx.fillStyle = '#fff';
        this.ctx.font = '20px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 10, 20);
    }

    run() {
        setInterval(() => {
            this.update();
            this.draw();
        }, 100);
    }
}

const game = new Game();
game.run();
