import { Injectable } from '@nestjs/common';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CartService {

  constructor(
    private readonly prisma: PrismaService, 
    private readonly httpService: HttpService,
  ){}

  async fetchDataFromOtherService(id: string): Promise<any> {
    try {
      const url = `http://localhost:3001/items/${id}`;
      const { data } = await firstValueFrom(
        this.httpService.get<any>(url),
      );
      return data;
    } catch (error) {
      console.error('Error fetching data from other service', error);
      throw new Error('Failed to fetch data');
    }
  }

  async create(createCartDto: CreateCartDto, userId: string): Promise<object> {
    const { items } = createCartDto;

    // TODO: Implementar a lógica para buscar os preços dos produtos (items)
    // e calcular o valor total do carrinho.

    this.httpService.get("http://localhost:8081/products", {
      data: {
        items: createCartDto.items
      }
    });

    return await this.prisma.cart.create({
      data: {
        userId: userId,
        items: {
          create: items,
        },
        totalValue: 1
      },
    });
  }

  findAll() {
    return `This action returns all cart`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cart`;
  }

  update(id: number, updateCartDto: UpdateCartDto) {
    return `This action updates a #${id} cart`;
  }

  remove(id: number) {
    return `This action removes a #${id} cart`;
  }
}
