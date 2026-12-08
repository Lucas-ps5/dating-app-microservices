import { MigrationInterface, QueryRunner } from "typeorm";

export class ConvertSexualOrientationToEnum1760700000000 implements MigrationInterface {
  name = "ConvertSexualOrientationToEnum1760700000000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE "users_sexual_orientation_enum" AS ENUM (
        'HOMOSEXUAL', 'HETEROSEXUAL', 'BISEXUAL'
      )
    `);
    await queryRunner.query(`
      ALTER TABLE "users"
      ALTER COLUMN "sexualOrientation"
      TYPE "users_sexual_orientation_enum"
      USING upper("sexualOrientation")::"users_sexual_orientation_enum"
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      ALTER COLUMN "sexualOrientation" TYPE varchar(100)
      USING "sexualOrientation"::text
    `);
    await queryRunner.query(`DROP TYPE "users_sexual_orientation_enum"`);
  }
}
