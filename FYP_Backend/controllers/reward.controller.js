import { StatusCodes } from "http-status-codes";
import { prisma } from '../utils/prisma.js'
import { getBadgeByProgress } from "../utils/reward.js";


export async function getReward(req, res) {
    try {
        const id = req.params.userId;
        const userId = parseInt(id);

        // check valid userId
        if (isNaN(userId)) {
            return res.status(400).json({ message: "Invalid userId" });
        }

        const aisuggestionbyUserId = await prisma.aIFeedback.findFirst({
            where: { userId },
            orderBy: { generatedAt: "desc" }
        });

        // if no previous AI feedback found
        if (!aisuggestionbyUserId) {
            return res.status(404).json({ message: "No progress record found" });
        }

        const { overallProgressAtGeneration } = aisuggestionbyUserId;

        const rewardbyProgressPercentage =
            await getBadgeByProgress(overallProgressAtGeneration);

        if (!rewardbyProgressPercentage) {
            return res.status(500).json({ message: "Could not calculate reward" });
        }

        const { name, description, level, points } = rewardbyProgressPercentage;

        await prisma.reward.create({
            data: {
                badgeName: name,
                points,
                description,
                level,
                userId
            }
        });

        return res.status(200).json({
            message: "successful",
            data: rewardbyProgressPercentage
        });

    } catch (error) {
        console.error("Error:", error);
        return res.status(StatusCodes.OK).json({
            message: "Something went wrong",
            error: error.message
        });
    }
}
