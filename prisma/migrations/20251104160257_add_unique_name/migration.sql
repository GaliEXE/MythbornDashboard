/*
  Warnings:

  - You are about to drop the `user_profile` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `user_profile`;

-- CreateTable
CREATE TABLE `userProfile` (
    `userId` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `userRoles` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NULL,
    `description` VARCHAR(191) NULL,
    `firstLogin` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `userProfile_name_key`(`name`),
    PRIMARY KEY (`userId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
