export async function getBadgeByProgress(progress) {
    if (progress >= 90) {
      return {
        name: "Killer",
        points: 50,
        emoji: "🔥",
        level: 5,
        description: "You're absolutely crushing your habits with elite consistency!"
      };
    }
  
    if (progress >= 70) {
      return {
        name: "Strong Performer",
        points: 30,
        emoji: "⚡",
        level: 4,
        description: "Great rhythm! You're showing strong control over your habits."
      };
    }
  
    if (progress >= 50) {
      return {
        name: "Getting There",
        points: 15,
        emoji: "📈",
        level: 3,
        description: "You're moving in the right direction. Keep building momentum!"
      };
    }
  
    if (progress >= 30) {
      return {
        name: "You Can Do It!",
        points: 5,
        emoji: "✨",
        level: 2,
        description: "Small progress is still progress. Keep going — you're improving!"
      };
    }
  
    return {
      name: "Reset Warrior",
      points: 0,
      emoji: "🌱",
      level: 1,
      description: "Everyone restarts. You’re still in the game — ready for a comeback!"
    };
  }
  