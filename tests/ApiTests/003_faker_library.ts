// Install faker-js library for generating dynamic data for this particular project
// npm install @faker-js/faker 

import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

console.log(faker.person.firstName());
console.log(faker.animal.bear());
console.log(DateTime.now().toFormat("yyyy-MM-dd"));

