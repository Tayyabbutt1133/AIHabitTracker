import { StatusCodes } from 'http-status-codes'
import Groq from 'groq-sdk';
import { prisma } from '../utils/prisma.js'
import { getProgressValue } from '../utils/status.js';


export async function postHabit(req, res) {

    const { habitName, description, frequency, askAI, Id } = req.body;
    console.log(habitName, description, frequency, askAI, Id)
    const userId = parseInt(Id);

    if (!habitName || !description || !frequency || !askAI) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            message: "Something is Missing !"
        });
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    try {
        const AIResponse = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a helpful assistant. Always respond with a *short, clear suggestion making it very human oriented that connects with human* (1-6 sentences max)."
                },
                {
                    role: "user",
                    content: `Give a small suggestion about this habit:\n"${askAI}"`,
                },
            ],
            model: "llama-3.1-8b-instant",
        });
        const AIsuggestions = AIResponse.choices?.[0]?.message?.content || "No suggestion found";
        console.log("AI Suggestion : ", AIsuggestions);

        const habit_save_response = await prisma.habit.create({
            data: {
                habitName,
                description,
                frequency,
                askAI,
                userId,
                aiSuggestion: AIsuggestions,
            }
        })

        const habitsJSON = await prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                habits: true
            }
        })
        const habitsArray = habitsJSON.habits;
        console.log("Habit API Triggered/Data is : ", habitsArray);
        if (habitsArray.length === 0) {
            return res.json({ message: "No habits found", individual: [], overall: 0 });
        }

        // Logic : bcz default value of any habit will be pending, we need to just get count of pending habits after new habit addition and update that attribute value
        const pending = habitsArray.filter(h => h.status === "pending").length;




        // Need to update total count & pending habits
        await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                totalhabits: habitsArray.length,
                pendingcount: pending,
            }
        })




        return res.status(StatusCodes.OK).json({
            message: "everything working fine",
            data: habit_save_response,
        });

    } catch (error) {
        console.error("AI Integration Error:", error);
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: "AI request failed",
        });
    }


}


export async function getHabitsbyUserId(req, res) {

    const userid = parseInt(req.params.userId);

    const habits = await prisma.habit.findMany({
        where: {
            userId: userid
        }
    })

    return res.status(StatusCodes.OK).json({
        habits
    })
}

export async function getHabitDetailById(req, res) {
    try {
        const habit_id = parseInt(req.params.habitId);
        const habit = await prisma.habit.findUnique({
            where: { id: habit_id },
        });

        if (!habit) {
            return res.status(404).json({ message: "Habit not found" });
        }

        return res.json({
            message: "Success",
            data: habit,
        });
    } catch (error) {
        console.error("Error fetching habit:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export async function updateHabit(req, res) {
    try {
        const habitId = Number(req.params.habitId);
        const { habit_name, description, frequency, askAI, status } = req.body;

        if (!habitId || isNaN(habitId)) {
            return res.status(400).json({ message: "Invalid habit ID" });
        }

        const existingAskfromAI = await prisma.habit.findUnique({
            where: { id: habitId },
            select: { askAI: true },
        });
        if (!existingAskfromAI) {
            return res.status(404).json({ message: "Habit not found" });
        }

        let updatedSuggestion;

        if (askAI !== existingAskfromAI.askAI) {
            try {
                const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
                const AIResponse = await groq.chat.completions.create({
                    messages: [
                        {
                            role: "system",
                            content: "You are a helpful assistant. Respond with a short, clear, human-oriented suggestion (1–6 sentences).",
                        },
                        {
                            role: "user",
                            content: `Give a small suggestion about this habit:\n"${askAI}"`,
                        },
                    ],
                    model: "llama-3.1-8b-instant",
                });

                updatedSuggestion = AIResponse.choices?.[0]?.message?.content || "No suggestion found";
            } catch (error) {
                console.error("AI generation failed:", error);
                updatedSuggestion = "Could not generate AI suggestion.";
            }
        }

        // we will get habit status through unique ID
        const existingstatus = await prisma.habit.findFirst({
            where: { id: habitId },
        })
        let StatusChangedProgressValue;

        // If status changed from client/user, two Ops need to be Perform
        // 1. update habit status and progress value   
        // 2. update total count of pending or completed or skipped count in user model
        if (status !== existingstatus.status) {
            StatusChangedProgressValue = getProgressValue(status);
            await prisma.habit.update({
                where: {
                    id: habitId
                },
                data: {
                    status: status,
                    progress: StatusChangedProgressValue,
                }
            })
            const habitsJSON = await prisma.user.findUnique({
                where: {
                    id: existingstatus.userId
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



            await prisma.user.update({
                where: {
                    id: existingstatus.userId // getting userID from habit model
                },
                data: {
                    pendingcount: pending,
                    skippedcount: skipped,
                    completedcount: completed
                }
            })

        }
        await prisma.habit.update({
            where: { id: habitId },
            data: {
                habit_name,
                description,
                frequency,
                askAI,
                AIsuggestions: updatedSuggestion,
            },
        });

        return res.json({
            success: true,
            message: "Habit updated successfully",
        });
    } catch (error) {
        console.error("Error updating habit:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export async function deleteHabitById(req, res) {
    try {
        const habit_id = parseInt(req.params.habitId);

        await prisma.habitStatus.delete({
            where: {
                id: habit_id
            }
        })

        await prisma.habit.delete({
            where: { id: habit_id },
        });

        return res.json({
            message: "Habit deleted successfully",
        });
    } catch (error) {
        console.error("Error deleting habit:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export async function getAISuggestions(req, res) {


    const { userId } = req.params;
    const id = parseInt(userId);

    const AIsuggestions = await prisma.habit.findMany({
        where: {
            userId: id
        },
        select: {
            aiSuggestion: true
        },
        take: 3
    })
    return res.status(StatusCodes.OK).json({
        suggestions: AIsuggestions
    });


}

