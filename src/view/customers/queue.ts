import { stand } from '../../content/stores';
import type { Sale } from '../../sim/state';

export type Demand = {
  shelf: number;
  goods?: readonly { sku: string; shelf: bigint }[];
  serviceDuration?: number;
  serviceMs: number;
  sale: Readonly<Sale> | undefined;
  limit: 0 | 8 | 16;
  effects: boolean;
};

// A fixed pool represents demand. Only an observed new durable ID can put a
// product into a shopper's hand. Reopening a scene consumes no old receipts.
export class CustomerQueue {
  private last: string | undefined;
  private paidAt = -Infinity;
  private paid: Readonly<Sale> | undefined;
  constructor(initial?: Readonly<Sale>) {
    this.last = initial?.eventId;
  }
  sample(d: Demand, t: number, motion: boolean) {
    if (d.sale?.eventId !== this.last) {
      this.last = d.sale?.eventId;
      this.paid = d.limit && motion ? d.sale : undefined;
      this.paidAt = t;
    }
    const age = t - this.paidAt;
    const buyer = d.limit && this.paid && age < 2.4 ? this.paid : undefined;
    const phase = 1 - d.serviceMs / (d.serviceDuration ?? stand.rateDen * 1000);
    return {
      buyer,
      age,
      progress: motion ? phase : 1,
      demand: d.limit ? Math.min(d.limit, d.shelf) : 0,
      coin: !!buyer && motion && d.effects && age < 0.5,
    };
  }
}
