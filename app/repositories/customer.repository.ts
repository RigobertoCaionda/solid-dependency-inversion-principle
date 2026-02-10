import Database from "@ioc:Adonis/Lucid/Database";
import { ICustomerRepository } from "App/interfaces/ICustomerRepository";
import Customer from "App/Models/Customer";

export class CustomerRepository implements ICustomerRepository {
    // Testando índices no banco de dados
  async findAllWithAssociation(): Promise<any> {
    return await Database.rawQuery(`
    SELECT SQL_NO_CACHE *
    FROM customers
    ORDER BY name
    LIMIT 50;
  `);
  }
}
