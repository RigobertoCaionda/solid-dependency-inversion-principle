
import { IPortalCustomerRepository } from "App/interfaces/IPortalCustomerRepository";
import { IPortalCustomerService } from "App/interfaces/IPortalCustomerService";

export class PortalCustomerService implements IPortalCustomerService {
    constructor(private portalCustomerRepository: IPortalCustomerRepository) {}

    public getAllPortalCustomers() {
        return this.portalCustomerRepository.findAllWithAssociation();
    }
}