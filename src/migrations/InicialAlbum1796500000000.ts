import { MigrationInterface, QueryRunner } from 'typeorm';

export class InicialAlbum1796500000000 implements MigrationInterface {
  name = 'InicialAlbum1796500000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TYPE "public"."usuarios_rol_enum" AS ENUM('admin', 'usuario')`);
    await queryRunner.query(`CREATE TABLE "albumes" (
      "id" SERIAL NOT NULL,
      "nombre" character varying(80) NOT NULL,
      CONSTRAINT "UQ_albumes_nombre" UNIQUE ("nombre"),
      CONSTRAINT "PK_albumes_id" PRIMARY KEY ("id")
    )`);
    await queryRunner.query(`CREATE TABLE "usuarios" (
      "id" SERIAL NOT NULL,
      "nombre" character varying(80) NOT NULL,
      "email" character varying NOT NULL,
      "password" character varying NOT NULL,
      "rol" "public"."usuarios_rol_enum" NOT NULL DEFAULT 'usuario',
      "creadoEn" TIMESTAMP NOT NULL DEFAULT now(),
      CONSTRAINT "UQ_usuarios_email" UNIQUE ("email"),
      CONSTRAINT "PK_usuarios_id" PRIMARY KEY ("id")
    )`);
    await queryRunner.query(`CREATE TABLE "etiquetas" (
      "id" SERIAL NOT NULL,
      "texto" character varying(30) NOT NULL,
      CONSTRAINT "UQ_etiquetas_texto" UNIQUE ("texto"),
      CONSTRAINT "PK_etiquetas_id" PRIMARY KEY ("id")
    )`);
    await queryRunner.query(`CREATE TABLE "fotos" (
      "id" SERIAL NOT NULL,
      "titulo" character varying(100) NOT NULL,
      "fotografo" character varying(100),
      "descripcion" text,
      "calificacion" real NOT NULL DEFAULT 0,
      "ruta" character varying NOT NULL,
      "creadoEn" TIMESTAMP NOT NULL DEFAULT now(),
      "actualizadoEn" TIMESTAMP NOT NULL DEFAULT now(),
      "albumId" integer,
      "usuarioId" integer,
      CONSTRAINT "PK_fotos_id" PRIMARY KEY ("id")
    )`);
    await queryRunner.query(`CREATE TABLE "foto_etiquetas" (
      "foto_id" integer NOT NULL,
      "etiqueta_id" integer NOT NULL,
      CONSTRAINT "PK_foto_etiquetas" PRIMARY KEY ("foto_id", "etiqueta_id")
    )`);
    await queryRunner.query(`CREATE INDEX "IDX_foto_etiquetas_etiqueta_id" ON "foto_etiquetas" ("etiqueta_id")`);
    await queryRunner.query(`ALTER TABLE "fotos" ADD CONSTRAINT "FK_fotos_album" FOREIGN KEY ("albumId") REFERENCES "albumes"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE "fotos" ADD CONSTRAINT "FK_fotos_usuario" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE "foto_etiquetas" ADD CONSTRAINT "FK_foto_etiquetas_foto" FOREIGN KEY ("foto_id") REFERENCES "fotos"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    await queryRunner.query(`ALTER TABLE "foto_etiquetas" ADD CONSTRAINT "FK_foto_etiquetas_etiqueta" FOREIGN KEY ("etiqueta_id") REFERENCES "etiquetas"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "foto_etiquetas" DROP CONSTRAINT "FK_foto_etiquetas_etiqueta"`);
    await queryRunner.query(`ALTER TABLE "foto_etiquetas" DROP CONSTRAINT "FK_foto_etiquetas_foto"`);
    await queryRunner.query(`ALTER TABLE "fotos" DROP CONSTRAINT "FK_fotos_usuario"`);
    await queryRunner.query(`ALTER TABLE "fotos" DROP CONSTRAINT "FK_fotos_album"`);
    await queryRunner.query(`DROP INDEX "public"."IDX_foto_etiquetas_etiqueta_id"`);
    await queryRunner.query(`DROP TABLE "foto_etiquetas"`);
    await queryRunner.query(`DROP TABLE "fotos"`);
    await queryRunner.query(`DROP TABLE "etiquetas"`);
    await queryRunner.query(`DROP TABLE "usuarios"`);
    await queryRunner.query(`DROP TABLE "albumes"`);
    await queryRunner.query(`DROP TYPE "public"."usuarios_rol_enum"`);
  }
}
