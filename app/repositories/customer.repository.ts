import { ICustomerRepository } from "App/interfaces/ICustomerRepository";

export class CustomerRepository implements ICustomerRepository {
    findAllWithAssociation() {
        return [
            {
                id: 1,
                name: "Customer 1",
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
            {
                id: 2,
                name: "Customer 2",
                orders: [
                    {
                        id: 3,
                        total: 300,
                    },
                    {
                        id: 4,
                        total: 400,
                    },
                ],
            },
        ];  
    }
}