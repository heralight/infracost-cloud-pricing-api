import { attributeFilterToCondition, filterToCondition } from './query';

describe('filterToCondition', () => {
  it('quotes identifiers that need it and escapes literals', () => {
    expect(filterToCondition('vendorName', 'aws')).toBe(`"vendorName" = 'aws'`);
  });

  it('escapes single quotes in values', () => {
    expect(filterToCondition('service', "o'brien")).toBe(
      `service = 'o''brien'`
    );
  });

  it('builds an IN condition for array values', () => {
    expect(filterToCondition('region', ['us-east-1', 'eu-west-1'])).toBe(
      `region IN ('us-east-1','eu-west-1')`
    );
  });

  it('uses a case sensitive regex match for _regex keys', () => {
    expect(filterToCondition('service_regex', '/^Amazon/')).toBe(
      `service ~ '^Amazon'`
    );
  });

  it('uses a case insensitive regex match when the i flag is set', () => {
    expect(filterToCondition('service_regex', '/^amazon/i')).toBe(
      `service ~* '^amazon'`
    );
  });

  it('treats an empty value as empty-or-null', () => {
    expect(filterToCondition('region', '')).toBe(
      `(region = '' OR region IS NULL)`
    );
  });
});

describe('attributeFilterToCondition', () => {
  it('matches a jsonb attribute value', () => {
    expect(
      attributeFilterToCondition({ key: 'instanceType', value: 'm5.large' })
    ).toBe(`attributes ->> 'instanceType' = 'm5.large'`);
  });

  it('matches a jsonb attribute against a regex', () => {
    expect(
      attributeFilterToCondition({
        key: 'instanceType',
        value_regex: '/^m5/i',
      })
    ).toBe(`attributes ->> 'instanceType' ~* '^m5'`);
  });

  it('treats an empty value as missing-or-empty', () => {
    expect(
      attributeFilterToCondition({ key: 'preInstalledSw', value: '' })
    ).toBe(
      `(attributes -> 'preInstalledSw' IS NULL OR attributes ->> 'preInstalledSw' = '')`
    );
  });
});
