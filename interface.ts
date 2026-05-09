{
  "name": "q25_delivr",
  "scripts": {
    "tsx": "tsx",
    "test-delivr": "jest --coverage delivr.test.ts",
    "start": "tsx server.ts",
    "start-coverage": "c8 --reporter=text --reporter=lcov tsx server.ts",
    "test-server": "jest server.test.ts",
    "dev": "tsx watch --clear-screen=false --include 'config.json' server.ts"
  },
  "jest": {
    "maxWorkers": 1,
    "preset": "ts-jest"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.18.2",
    "morgan": "^1.10.0",
    "sync-request-curl": "^3.0.0"
  },
  "devDependencies": {
    "@types/cors": "^2.8.13",
    "@types/express": "^4.17.17",
    "@types/jest": "^29.5.0",
    "@types/morgan": "^1.9.4",
    "@types/node": "^20.0.0",
    "c8": "^8.0.0",
    "jest": "^29.5.0",
    "ts-jest": "^29.1.0",
    "tsx": "^3.12.7",
    "typescript": "^5.0.0"
  }
}
