import { StatusCodes } from "http-status-codes";
import Groq from "groq-sdk";
import { prisma } from "../utils/prisma.js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function getUserProgress(req, res) {
    try {
        const userId = parseInt(req.params.userId);

        const habitsJSON = await prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                habits: true
            }
        })

        const habitsArray = habitsJSON.habits;


        if (habitsArray.length === 0) {
            return res.json({ message: "No habits found", individual: [], overall: 0 });
        }

        // Basic calculations
        const completed = habitsArray.filter(h => h.status === "completed").length;
        const pending = habitsArray.filter(h => h.status === "pending").length;
        const skipped = habitsArray.filter(h => h.status === "skipped").length;
        const total = habitsArray.length;
        const overallProgress = Math.round(
            habitsArray.reduce((s, h) => s + (h.progress || 0), 0) / total
        );

        const habitData = {
            habitsArray,
            statusCount: {
                completedhabits: completed,
                pendinghabits: pending,
                skippedhabits: skipped
            },
            totalhabits: total,
            overallProgress: overallProgress
        }


        const lastFeedback = await prisma.aIFeedback.findFirst({
            where: {
                userId: userId
            },
            orderBy: {
                generatedAt: 'desc'
            }
        })
        const HAS_CHANGED =
            lastFeedback.completedCountAtGeneration !== completed ||
            lastFeedback.pendingCountAtGeneration !== pending ||
            lastFeedback.skippedCountAtGeneration !== skipped;


        let AISuggestion;

        if (!lastFeedback || HAS_CHANGED) {
            console.log("HAS CHANGED CONDITION IS TRUE !")
            console.log("SOME STATUSES/COUNTS HAVE CHANGED, NOW GETTING NEW AI SUGGESTION !")

            const AIResponse = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `You are a world-class Habit Performance Analyst and Behavior Change Coach.
    
    Your job is to:
    - interpret numerical and descriptive habit data with precision
    - understand the user's motivations, consistency patterns, strengths, and struggles
    - identify progress trends and behavioral patterns from the data
    - provide supportive, psychologically safe, human-friendly feedback
    - be concise but meaningful
    - give practical next-step advice that is easy for the user to take action on
    - motivate the user without sounding generic or robotic
    - Very Important, if everything looks fine then there is no need to generate irrelevant information.
    - If you don't know anything, just respond that you are consfused and didn't able to understand
    - Also don't add an initial line "Based on data", instead start with your analysis directly.
    - Also, do mention habits current percentage and each statuses count while giving suggestions for better context and refernece.
    
    DO NOT repeat the data.
    Focus on interpretation, insight, and guidance.
              `
                    },
                    {
                        role: "user",
                        content: `
                        Analyze the user's habit progress data below and generate feedback that is:
    - personalized to the numbers and patterns
    - constructive and supportive
    - motivating, but not exaggerated
    - short (5–8 lines max)
    - focused on actionable advice the user can apply immediately
    
    Include:
    1. A concise summary of what the data shows
    2. Specific strengths based on real patterns in the data
    3. Areas where the user can improve
    4. One small practical step the user can take today to improve their habit performance
    
    DATA (JSON):
    ${JSON.stringify(habitData, null, 2)}
              `
                    }
                ],
                model: "llama-3.1-8b-instant"
            });
            AISuggestion = AIResponse.choices?.[0]?.message.content

            await prisma.aIFeedback.create({
                data: {
                    userId: userId,
                    message: AISuggestion,
                    pendingCountAtGeneration: pending,
                    skippedCountAtGeneration: skipped,
                    completedCountAtGeneration: completed,
                    overallProgressAtGeneration : overallProgress
                }
            })

        } else {
            AISuggestion = lastFeedback.message;
        }

        return res.status(StatusCodes.OK).json({
            message: "Success",
            statusCount: {
                completedhabits: completed,
                pendinghabits: pending,
                skippedhabits: skipped
            },
            totalhabits: total,
            overallProgress: overallProgress,
            suggestion: AISuggestion
        })



    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}


export async function getHabitsCountProgress(req, res) {

    const userId = parseInt(req.params.userId);
    console.log("Progress API User ID : ", userId);

    const habitsJSON = await prisma.user.findUnique({
        where: {
            id: userId
        },
        select: {
            habits: true
        }
    })

    const habitsArray = habitsJSON.habits;


    if (habitsArray.length === 0) {
        return res.json({ message: "No habits found", individual: [], overall: 0 });
    }
    const completed = habitsArray.filter(h => h.status === "completed").length;
    const pending = habitsArray.filter(h => h.status === "pending").length;
    const skipped = habitsArray.filter(h => h.status === "skipped").length;

    const total = habitsArray.length;
    const overallProgress = Math.round(
        habitsArray.reduce((s, h) => s + (h.progress || 0), 0) / total
    );

    const habitData = [{
        completedHabits: completed,
        pendinghabits: pending,
        skippedhabits: skipped,
        totalhabits: total,
        overall: overallProgress
    }]


    return res.status(StatusCodes.OK).json({
        message: "successful",
        habitData
    })

}