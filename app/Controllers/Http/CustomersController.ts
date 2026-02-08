import { inject } from "@adonisjs/fold";
import type { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import { ICustomerService } from "App/interfaces/ICustomerService";
import { IPortalCustomerService } from "App/interfaces/IPortalCustomerService";

// Estamos injetando as dependências dos serviços no controller, esses objetos foram criados no AppProvider, que é o Composition Root da nossa aplicação. Os parametros do inject devem seguir a mesma ordem dos parametros do constructor do controller.
@inject(["CustomerService", "PortalCustomerService"])
export default class CustomersController {
  // Composition Root é o lugar onde os objetos são criados e as dependências são injetadas.
  constructor(
    private customerService: ICustomerService,
    private portalCustomerService: IPortalCustomerService,
  ) {}

  public async index({}: HttpContextContract) {
    const customers = this.customerService.getAllCustomers();
    return customers;
  }

  public async listPortalCustomers({}: HttpContextContract) {
    const portalCustomers = this.portalCustomerService.getAllPortalCustomers();
    return portalCustomers;
  }
}
