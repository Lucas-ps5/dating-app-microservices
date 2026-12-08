import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserSexualOrientation1760600000000 implements MigrationInterface {
  name = "AddUserSexualOrientation1760600000000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "sexualOrientation" varchar(100)
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      DROP COLUMN IF EXISTS "sexualOrientation"
    `);
  }
}
