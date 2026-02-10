import { ICustomerRepository } from "App/interfaces/ICustomerRepository";
import { ICustomerService } from "App/interfaces/ICustomerService";

export class CustomerService implements ICustomerService {
    constructor(private customerRepository: ICustomerRepository) {}

    public async getAllCustomers() {
        return await this.customerRepository.findAllWithAssociation();
    }
}