-- AlterTable
ALTER TABLE `pending_bugs` ADD COLUMN `attachments` VARCHAR(191) NULL,
    ADD COLUMN `stepsToRecreate` VARCHAR(191) NULL;
