import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',      // Usuario por defecto de XAMPP
      password: '',          // Contraseña por defecto (vacía)
      database: 'curso_nest_db', // ¡Asegúrate de haber creado esta BD!
      autoLoadModels: true,
      synchronize: true,     // Crea las tablas automáticamente
    }),
    UsersModule,
  ],
})
export class AppModule {}