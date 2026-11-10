import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettierConfig from 'eslint-config-prettier';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unicorn from 'eslint-plugin-unicorn';
import tseslint from 'typescript-eslint';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...tseslint.configs.recommended,
  {
    plugins: {
      unicorn,
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }], // console.warn과 console.error는 허용, 나머지는 경고로 설정
      eqeqeq: 'error', // 엄격한 동등 비교를 강제하여 예기치 않은 타입 변환을 방지 (== 금지)
      curly: ['error', 'all'], // 모든 제어문에 중괄호 사용을 강제

      '@typescript-eslint/no-explicit-any': 'warn', // any 사용을 경고로 설정
      '@typescript-eslint/no-unused-vars': 'warn', // 사용하지 않는 변수에 대한 경고 설정

      // 컴포넌트 내부에서 컴포넌트를 선언하지 못하게 함 (렌더마다 새 타입이 생겨 언마운트/리마운트·상태 초기화 발생)
      // const Parent = () => { const Child = () => <div />; return <Child />; } ❌
      // const Child = () => <div />; const Parent = () => <Child />; ✅
      'react/no-unstable-nested-components': ['error', { allowAsProps: false }],

      // {items.map((item, index) => <Item key={index} />)} ❌ (정적 목록은 예외이므로 warn)
      // {items.map((item) => <Item key={item.id} />)} ✅
      'react/no-array-index-key': 'warn',

      // {items.length && <List />} ❌ 길이가 0이면 화면에 "0"이 렌더링됨
      // {items.length > 0 && <List />} ✅
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXExpressionContainer > LogicalExpression[operator='&&'] > MemberExpression.left[property.name='length']",
          message: '`length &&`는 0이 렌더링됩니다. `length > 0 &&`로 비교하세요.',
        },
        {
          selector:
            "JSXExpressionContainer > LogicalExpression[operator='&&'] > ChainExpression.left > MemberExpression[property.name='length']",
          message: '`length &&`는 0이 렌더링됩니다. `length > 0 &&`로 비교하세요.',
        },
      ],

      // type Props = { ... } ❌ / interface Props { ... } ✅ (객체 타입은 interface로 통일)
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],

      // import { User } from './types' (타입만 사용) ❌ / import type { User } from './types' ✅
      '@typescript-eslint/consistent-type-imports': 'error',

      // import { a } from 'x'; import { b } from 'x'; ❌ / import { a, b } from 'x'; ✅
      'import/no-duplicates': 'error',

      'simple-import-sort/imports': 'error', // import 정렬 규칙을 오류로 설정
      'simple-import-sort/exports': 'error', // export 정렬 규칙을 오류로 설정

      'no-else-return': 'error', // else 블록 없이 return을 사용하도록 권장
      'max-depth': ['error', 3], // 최대 블록 깊이를 2로 제한하여 코드의 복잡성을 줄임

      'unicorn/no-for-loop': 'error', // for 루프 대신 랙(for-of, for-in, forEach 등)을 사용하도록 권장

      // const item = arr.filter(x => x.id === id)[0] ❌
      // const item = arr.find(x => x.id === id) ✅
      'unicorn/prefer-array-find': 'error',

      // arr.reduce((acc, x) => acc.concat(x.items), []) ❌
      // arr.flatMap(x => x.items) ✅
      'unicorn/prefer-array-flat-map': 'error',

      // arr.filter(x => x.active).length > 0 ❌
      // arr.some(x => x.active) ✅
      'unicorn/prefer-array-some': 'error',

      // arr.indexOf(item) !== -1 ❌
      // arr.includes(item) ✅
      'unicorn/prefer-includes': 'error',

      // /^https/.test(url) ❌
      // url.startsWith('https') ✅
      'unicorn/prefer-string-starts-ends-with': 'error',

      // const value = foo ? foo : bar ❌
      // const value = foo || bar ✅
      'unicorn/prefer-logical-operator-over-ternary': 'error',

      // if/else 대입을 삼항으로 강제하는 규칙 → 사용 안 함 (조건이 늘면 삼항이 커지므로 if/else·early return 허용)
      'unicorn/prefer-ternary': 'off',

      // 단일 삼항은 허용, 삼항 안의 삼항은 금지
      // const v = a ? 1 : b ? 2 : 3 ❌
      // 분기가 늘면 early return·하위 컴포넌트·매핑 객체로 분리 ✅
      'no-nested-ternary': 'error',

      'unicorn/no-null': 'off', // null 대신 undefined 사용을 권장 (미사용❎)

      // Next.js에서 끄는게 필수
      'unicorn/prevent-abbreviations': 'off', // react / next.js에서는 관용어로 사용되는 약어들이 많아서 끄는게 좋음
      'unicorn/filename-case': 'off', // Next.js에서는 파일명에 대문자도 많이 사용하기 때문에 끄는게 좋음
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'commitlint.config.mjs']),
  prettierConfig,
]);

export default eslintConfig;
