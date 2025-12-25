-- CreateTable
CREATE TABLE `user_profile` (
    `name` VARCHAR(191) NOT NULL,
    `userRoles` VARCHAR(191) NOT NULL,
    `userId` INTEGER NOT NULL AUTO_INCREMENT,
    `status` VARCHAR(191) NULL,
    `description` VARCHAR(191) NULL,
    `firstLogin` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`userId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
