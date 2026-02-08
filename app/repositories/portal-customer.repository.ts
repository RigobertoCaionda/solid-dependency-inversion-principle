import { IPortalCustomerRepository } from "App/interfaces/IPortalCustomerRepository";

export class PortalCustomerRepository implements IPortalCustomerRepository {
    findAllWithAssociation() {
        return [
            {
                id: 1,
                name: "Portal Customer 1",
                orders: [
                    {
                        id: 1,
                        total: 100,
                    },
                    {
                        id: 2,
                        total: 200,
                    },
                ],
            },
        ]
    }
}