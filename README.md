This project uses three different approaches to handle asynchronous operations to complete a series of chores in sequence.

- callbackVersion.js uses `callback` functions.
- promiseVersion.js uses the Promise constructor. The results are handled by the `then` and `catch` methods.
- asyncAwaitVersion uses the Promise constructor. The results are handled by `async` and `await` keywords in the const.

The chores are completed in order using `setTimeout()` to simulate the time required for each task.Each chore runs after a delay and must finish successfully before the next chore begins.

The project also uses `Math.random()` to determine whether a chore succeeds or fails, creating different possible outcomes each time the program runs.
