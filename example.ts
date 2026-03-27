declare const obj: any;
declare const val: any;
declare const testEnumValueToKey: (p: any, q: any) => any;
type NormalEnum<T> = any;
type E = any;

/* before:
const keyName =
  obj[val] !== undefined
    ? // TS reverse mapped enum
      (obj[val] as string)
    : // Normal enum / `const object`
      // TODO: Figure out a way to cache the names of commonly-used enum numbers for performance if needed
      (testEnumValueToKey(obj as NormalEnum<E>, val) as string);
*/

// after:
const keyName =
  obj[val] === undefined
    ? // TS reverse mapped enum
      // TODO: Figure out a way to cache the names of commonly-used enum numbers for performance if needed
      (testEnumValueToKey(obj as NormalEnum<E>, val) as string)
    : (obj[val] as string);

/* expected:
const keyName =
  obj[val] === undefined
    ? // Normal enum / `const object`
      // TODO: Figure out a way to cache the names of commonly-used enum numbers for performance if needed
      (testEnumValueToKey(obj as NormalEnum<E>, val) as string)
    : // TS reverse mapped enum
      (obj[val] as string);
*/
