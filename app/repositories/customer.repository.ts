import { ICustomerRepository } from "App/interfaces/ICustomerRepository";
import Customer from "App/Models/Customer";

export class CustomerRepository implements ICustomerRepository {
    async findAllWithAssociation(): Promise<any> {
        return await Customer.query()
    }
}