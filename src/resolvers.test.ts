import { transformFilter } from './resolvers';

describe('transformFilter', () => {
  it('returns an empty filter when none is given', () => {
    expect(transformFilter(undefined as never)).toEqual({});
  });

  it('maps a plain value to $eq', () => {
    expect(transformFilter({ purchaseOption: 'on_demand' })).toEqual({
      purchaseOption: { $eq: 'on_demand' },
    });
  });

  it('maps an empty value to $in ["", null]', () => {
    expect(transformFilter({ termLength: '' })).toEqual({
      termLength: { $in: ['', null] },
    });
  });

  it('maps a _regex key to a $regex RegExp', () => {
    const result = transformFilter({ unit_regex: '/^hrs$/i' });
    const regex = result.unit.$regex as RegExp;
    expect(regex).toBeInstanceOf(RegExp);
    expect(regex.source).toBe('^hrs$');
    expect(regex.flags).toBe('i');
  });
});
