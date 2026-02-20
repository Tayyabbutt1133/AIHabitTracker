import { StatusCodes } from "http-status-codes";
import { prisma } from '../utils/prisma.js'



export async function notifyonNewHabit(req, res) {
    try {
        const { Id, habitName } = req.body;
        const uid = parseInt(Id);
        const messages = [
            `🎉 Awesome! Your new habit **${habitName}** is now live — one step closer to a stronger, healthier you!`,
            `💪 Great job! You just added **${habitName}** — a powerful move toward your health and growth.`,
            `✨ Nice! **${habitName}** is officially created. This is the start of a better, healthier you.`,
            `🔥 You did it! **${habitName}** is now part of your journey. Small steps → big transformation!`,
            `🚀 Habit added! **${habitName}** is now pushing you forward on your path to greatness.`
        ];

        const randomMessage = messages[Math.floor(Math.random() * messages.length)];

        await prisma.notifications.create({
            data: {
                userId: uid,
                notificationtriggermessage: randomMessage,
                notificationtriggername: habitName
            }
        });

        return res.status(200).json({
            message: "Successfully added Notification on habit creation",
        });

    } catch (error) {
        console.error("Error while creating habit notification:", error);

        return res.status(500).json({
            message: "Something went wrong while creating notification",
            error: error.message
        });
    }
}



export async function notifyonStatusChanged(req, res) {
    try {
        const { Id, status, habitName } = req.body;

        // Validate request
        if (!Id || !status || !habitName) {
            return res.status(400).json({
                message: "Id, status, and HabitName are required."
            });
        }

        const uid = parseInt(Id);

        // Messages based on user status
        const messageTemplates = {
            pending: [
                `⏳ "${habitName}" is pending. You've got this — a small start is better than no start!`,
                `Just a reminder! "${habitName}" is still pending. Take a moment today to complete it.`,
                `You're close! "${habitName}" is waiting — don’t lose your momentum!`
            ],
            skipped: [
                `⭕You skipped "${habitName}". It's okay — every journey has ups and downs.`,
                `No worries! "${habitName}" was skipped today. Tomorrow is another chance.`,
                `Skipped! "${habitName}" can still be done later. Don’t be too hard on yourself.`
            ],
            completed: [
                `🎉 Awesome! You completed "${habitName}" — consistency builds mastery!`,
                `Great job! "${habitName}" is completed. Every win counts.`,
                `🔥 You did it! "${habitName}" completed. This is how great habits are built!`
            ]
        };

        // Default if unexpected status
        const selectedMessages = messageTemplates[status] || [
            `"${habitName}" status updated to ${status}. Keep going!`
        ];

        // Pick random message
        const randomMessage = selectedMessages[Math.floor(Math.random() * selectedMessages.length)];

        // Store notification
        await prisma.notifications.create({
            data: {
                userId: uid,
                notificationtriggername: status,     // pending/skipped/completed
                notificationtriggermessage: randomMessage,
            }
        });

        return res.status(200).json({
            message: `Notification for status "${status}" created successfully.`,
        });

    } catch (error) {
        console.error("Error while creating habit status notification:", error);

        return res.status(500).json({
            message: "Something went wrong while creating notification",
            error: error.message
        });
    }
}


export async function getAllNotifications(req, res) {

    try {

        const { userId } = req.params;
        const uid = parseInt(userId);
        const allNotificationsByUserId = await prisma.notifications.findMany({
            where: {
                userId: uid
            }
        })


        return res.status(StatusCodes.OK).json({
            data: allNotificationsByUserId
        })


    } catch (error) {
        console.error("Error while creating habit status as notification:", error);

        return res.status(500).json({
            message: "Something went wrong while creating notification",
            error: error.message
        });
    }



}