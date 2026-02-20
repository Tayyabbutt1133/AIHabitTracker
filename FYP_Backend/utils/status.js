export const getProgressValue = (status) => {
    switch (status.toLowerCase()) {
        case "completed":
            return 100;
        case "skipped":
            return 0;
        case "pending":
            return 50; // optional midpoint for started but not finished
        default:
            return 0;
    }
}