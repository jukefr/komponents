# [komponents](https://code.juke.fr/kay/komponents)
common react components reused in my projects demo on juke.fr/komponents/

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=flat-square&logo=storybook&logoColor=white)
[![License](https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-blue?style=flat-square)](https://github.com/jukefr/komponents/blob/main/LICENSE)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/cmoswipe)

## install

```bash
# npm/pnpm
$ echo @kay:registry=https://code.juke.fr/api/packages/kay/npm/ >> .npmrc
$ npm install @kay/komponents
```

```bash
# yarn
echo \"@kay:registry\" \"https://code.juke.fr/api/packages/kay/npm/\" >> .yarnrc
$ yarn add @kay/komponents
```

## usage

### demo

the latest "automatic" (me copying over sftp manually) storybook is always on [juke.fr/komponents/](https://juke.fr/komponents/)

## development

### test suite

playwright is used for testing

```bash
$ npm run test:setup # only needed once to download the browsers

$ npm run test
```

playwright is cool because it gives you traces with screenshots you can go through step by step so yeah

### tested upgrade

the test suite can be used with npm-check-updates to mass upgrade the node modules and make sure stuff still (at least somewhat) works

```bash
$ npm run tested-upgrade
```

it will upgrade all the packages then run the test and do them one by one incrementally if that fails and not do any of the ones that makes the tests fail



## Development

To clone the repository locally:

```bash
$ git clone https://code.juke.fr/kay/komponents.git
```

## Contributing

Feel free to contact via the email bellow with a patch or anything.

### Issues
Open new issues by mailing [issues+komponents@juke.fr](mailto:issues+komponents@juke.fr)

---
beep boop

