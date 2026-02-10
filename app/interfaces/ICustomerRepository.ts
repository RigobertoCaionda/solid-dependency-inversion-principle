export interface ICustomerRepository {
  findAllWithAssociation(): Promise<any>;
}
