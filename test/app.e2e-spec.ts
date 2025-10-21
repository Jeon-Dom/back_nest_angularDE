import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
<<<<<<< HEAD
import request from 'supertest';
=======
<<<<<<< HEAD
import request from 'supertest';
=======
import * as request from 'supertest';
>>>>>>> 322f37d2b650f150bceaf89a1b125fc379456e38
>>>>>>> e0c9e510cf0d7a407d4446f49eed957b6c4b6082
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });
});
