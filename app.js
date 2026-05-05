/* 
You’ve been hired to assist in optimizing a delivery platform backend system. The system receives a large number of delivery tasks, each with a start time and an end time. Your goal is to help the team implement an algorithm that selects the maximum number of non-overlapping tasks a single delivery driver can perform.
The team is currently debating between two solutions:
A brute-force implementation that explores all combinations
A greedy solution that selects tasks ending the earliest
You must analyze, compare, and recommend the most appropriate strategy for this system which operates in real-time and must handle thousands of tasks per second.
 
Instructions
1- Implement the Brute-Force and Greedy Algorithms
Use JavaScript to write both solutions.
Use the following input sample to validate correctness:

const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];
2- Run Both Implementations
Confirm that both return the same correct result.
Time the execution for a large input (generate ~10,000 random tasks).
3- Compare the Two Approaches
 In a short paragraph, answer:
Which algorithm is faster for large inputs and why?
Which algorithm is easier to maintain and scale?
What are the memory trade-offs?
4- Justify Your Choice
 Based on performance, clarity, and real-world applicability, recommend one algorithm to be used in the final system. Explain why you chose it and under what conditions the other method might still be relevant.

5- Bonus (Optional): Stress Test Both Approaches
 Generate edge cases:
All tasks overlapping
All tasks non-overlapping
Tasks with the same start or end time
Evaluate how each algorithm behaves and if one fails to scale or break.

*/

// 1. Implement the Brute-Force and Greedy Algorithms
// Brute-Force Implementation
function isCompatible(current, selected) {
    for (const act of selected) {
        if (!(current.end <= act.start || current.start >= act.end)) {
            return false;
        }
    }
    return true;
}

function solveBruteForce(activities, index = 0, selected = []) {
    if (index === activities.length) return selected.length;

    // Option 1: Don't include the current task
    const without = solveBruteForce(activities, index + 1, selected);

    // Option 2: Include the current task (if compatible)
    let withCurrent = 0;
    if (isCompatible(activities[index], selected)) {
        withCurrent = solveBruteForce(activities, index + 1, [...selected, activities[index]]);
    }

    return Math.max(without, withCurrent);
}


// Greedy Implementation
function solveGreedy(activities) {
    // Sort tasks by end time
    const sorted = [...activities].sort((a, b) => a.end - b.end);
    
    let count = 0;
    let lastEnd = 0;

    for (const task of sorted) {
        if (task.start >= lastEnd) {
            count++;
            lastEnd = task.end;
        }
    }
    return count;
}

// Validation
console.log("Brute Force Result:", solveBruteForce(tasks)); 
console.log("Greedy Result:", solveGreedy(tasks));           


// 2. Run Both Implementations with Large Input
// Generate random tasks
function generateTasks(n) {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const start = Math.floor(Math.random() * 10000);
    const end = start + Math.floor(Math.random() * 10) + 1;
    arr.push({ start, end });
  }
  return arr;
}

const bigTasks = generateTasks(10000);

// Measure Greedy (fast)
console.time("Greedy Time");
solveGreedy([...bigTasks]); // copy to avoid sorting original
console.timeEnd("Greedy Time");


// Measure Brute-Force (slow)
console.time("Brute Force Time");
solveBruteForce(bigTasks);
console.timeEnd("Brute Force Time");

// 3. Compare the Two Approaches
/* The greedy is way faster because it runs in O(n log n) due to sorting, while the brute force is O(2^n) due to exploring all combinations. 

* The greedy is easier to maintain and scale as it is straightforward and efficient, while the brute-force can become unmanageable with larger inputs. 

* The brute-force approach has a much higher memory usage due to recursive calls and storing combinations, while the greedy approach uses minimal additional memory. */

// 4. Justify Your Choice

/* I recommend using greedy algorithm because of it efficiency and scalability. It handles thousands of tasks easily, it is also very fast, simple to understand and maintain compare to the brute-force. The brute force is relevant in cases where the input size is small or when you are unsure if greedy works for the problem. */

// 5. Bonus (Optional): Stress Test Both Approaches
// All overlapping → only 1 task possible
const overlap = [
  { start: 1, end: 5 },
  { start: 2, end: 6 },
  { start: 3, end: 7 }
];

// All non-overlapping → take all
const noOverlap = [
  { start: 1, end: 2 },
  { start: 2, end: 3 },
  { start: 3, end: 4 }
];

// Same start/end times
const sameTime = [
  { start: 1, end: 3 },
  { start: 1, end: 3 },
  { start: 1, end: 3 }
];

console.log("Overlap:", solveGreedy(overlap));
console.log("No Overlap:", solveGreedy(noOverlap));
console.log("Same Time:", solveGreedy(sameTime));