import { Injectable, NotFoundException } from '@nestjs/common';
import { QUOTES } from './quotes.data';

@Injectable()
export class QuotesService {
  findAll() {
    return QUOTES;
  }

  findOne(id: number) {
    const quote = QUOTES.find((q) => q.id === id);

    if (!quote) {
      throw new NotFoundException('Quote not found');
    }

    return quote;
  }
}
