import { camelKeys, generatePriceHash, generateProductHash } from './helpers';
import { Price, Product } from './types';

function product(overrides: Partial<Product> = {}): Product {
  return {
    productHash: '',
    sku: 'sku-1',
    vendorName: 'aws',
    region: 'us-east-1',
    service: 'AmazonEC2',
    productFamily: 'Compute Instance',
    attributes: {},
    prices: [],
    ...overrides,
  };
}

function price(overrides: Partial<Price> = {}): Price {
  return {
    priceHash: '',
    purchaseOption: 'on_demand',
    unit: 'Hrs',
    USD: '0.1',
    effectiveDateStart: '2024-01-01',
    ...overrides,
  };
}

describe('generateProductHash', () => {
  it('ignores the region for aws so existing Infracost hashes stay stable', () => {
    const a = generateProductHash(product({ region: 'us-east-1' }));
    const b = generateProductHash(product({ region: 'eu-west-1' }));
    expect(a).toBe(b);
  });

  it('includes the region for other vendors', () => {
    const a = generateProductHash(
      product({ vendorName: 'ibm', region: 'us-south' })
    );
    const b = generateProductHash(
      product({ vendorName: 'ibm', region: 'eu-de' })
    );
    expect(a).not.toBe(b);
  });

  it('is deterministic', () => {
    expect(generateProductHash(product())).toBe(generateProductHash(product()));
  });
});

describe('generatePriceHash', () => {
  it('is prefixed with the product hash', () => {
    const p = product({ productHash: 'abc123' });
    expect(generatePriceHash(p, price())).toMatch(/^abc123-/);
  });

  it('ignores usage amounts for aws but not for other vendors', () => {
    const aws = product({ productHash: 'h' });
    expect(generatePriceHash(aws, price({ startUsageAmount: '0' }))).toBe(
      generatePriceHash(aws, price({ startUsageAmount: '100' }))
    );

    const ibm = product({ productHash: 'h', vendorName: 'ibm' });
    expect(generatePriceHash(ibm, price({ startUsageAmount: '0' }))).not.toBe(
      generatePriceHash(ibm, price({ startUsageAmount: '100' }))
    );
  });
});

describe('camelKeys', () => {
  it('camel cases keys recursively', () => {
    expect(camelKeys({ foo_bar: { baz_qux: [{ a_b: 1 }] } })).toEqual({
      fooBar: { bazQux: [{ aB: 1 }] },
    });
  });

  it('leaves scalars alone', () => {
    expect(camelKeys('foo_bar')).toBe('foo_bar');
    expect(camelKeys(null)).toBeNull();
  });
});
