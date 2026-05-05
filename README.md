# Optimizing Task Scheduling Algorithm

## Description
This project implements brute-force and greedy algorithms to select the maximum number of non-overlapping tasks for a delivery platform backend system. It provides efficient solutions for task scheduling, comparing two approaches: a brute-force method that explores all combinations and a greedy solution that selects tasks ending the earliest. The implementation focuses on optimizing time and space complexity while analyzing performance for large inputs.

The project demonstrates the comparison of algorithms for interval scheduling problems, with a strong emphasis on performance analysis using Big O notation and real-world applicability.

## Features
- **Brute-Force Algorithm**: Explores all possible combinations of tasks to find the maximum non-overlapping set.
- **Greedy Algorithm**: Sorts tasks by end time and selects non-overlapping tasks greedily.
- **Performance Comparison**: Times both algorithms on large inputs (e.g., 10,000 tasks).
- **Stress Testing**: Handles edge cases like all overlapping tasks, all non-overlapping, and tasks with same start/end times.
- **Validation**: Ensures both algorithms return the same correct result for sample inputs.

## Installation and Usage
This is a Node.js application. To run the scheduler:

1. Ensure you have Node.js installed.
2. Clone the repository and navigate to the project directory.
3. Run the application:
   ```
   node app.js
   ```
The app.js file includes demos that implement both algorithms, compare their performance, and test edge cases.

## Example Usage
```javascript
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];

// Brute-Force Result
console.log("Brute Force Result:", solveBruteForce(tasks)); // Output: 3

// Greedy Result
console.log("Greedy Result:", solveGreedy(tasks)); // Output: 3
```

## Complexity Analysis
### Brute-Force Algorithm
- **Time Complexity**: O(2^n) - Exponential due to exploring all subsets of tasks.
- **Space Complexity**: O(n) - For the recursion stack and selected array copies.

### Greedy Algorithm
- **Time Complexity**: O(n log n) - Dominated by sorting tasks by end time.
- **Space Complexity**: O(n) - For the sorted copy of tasks.

## Data Structures Used
- **Arrays**: For storing the list of tasks and recursion.
- **Objects**: For representing individual tasks with start and end times.

## Optimizations
- Greedy algorithm uses in-place sorting where possible to minimize space.
- Brute-force is suitable only for small inputs; greedy scales for large datasets.
- Performance timing uses console.time for accurate measurements.

## Contributing
Feel free to submit issues or pull requests for improvements or additional features.

## License
This project is open-source. Please refer to the license file for details.