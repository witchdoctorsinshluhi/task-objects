export function personUpdate(data) {
  if (data.gender === 'female') {
    delete data.age;
  } else if (data.gender === 'male' && !('income' in data)) {
    data.income = 100000;
  }
  return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
  return Object.keys({ ...obj1, ...obj2, ...obj3 }).sort();
}

export function objectClone(obj, count) {
  return Array.from({ length: count }, (_, id) => ({
    ...structuredClone(obj),
    id,
  }));
}
