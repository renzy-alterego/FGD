const assert=require('node:assert/strict');
const {parse}=require('./script');const {markdown,serialize}=require('./builder');
const cases=[
['- [x] done', /type="checkbox"/],['- [ ] todo', /disabled/],['~~old~~',/<del>old<\/del>/],['https://example.com',/<a href="https:\/\/example.com"/],['| A | B |\n| :--- | ---: |\n| a | b |',/<th align="right">B/],['| A | B |\n| --- | --- |\n| a\\|b | c |',/a\|b/],['```cpp\nint x;\n```',/language-cpp/],['Title\n=====',/<h1>Title/],['[ref][a]\n\n[a]: https://example.com',/<a href=/],['<script>alert(1)</script>',/&lt;script&gt;/],['[bad](javascript:alert%281%29)',/^<p>bad<\/p>/],['![bad](data:text/html,abc)',/^<p>bad<\/p>/],['<img src=x onerror=alert(1)>',/&lt;img/],['[bad](javascript&#58;alert)',/^<p>bad<\/p>/]];
for(const [md,re] of cases) assert.match(parse(md),re,md);
assert.equal(markdown({type:'Strike',text:'old'}),'~~old~~');
assert.equal(serialize([{type:'Task',text:'- [x] done'},{type:'Heading',text:'Title'}]),'- [x] done\n\n# Title');
console.log('16 assertions passed');
