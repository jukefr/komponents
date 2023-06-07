# [komponents](https://code.juke.fr/kay/komponents)
common react components reused in my projects demo on juke.fr/komponents/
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

all of the commands assume you have `pnpm` installed so either switch all of these for `npm run` or `yarn` or just install `pnpm`

### test suite

playwright is used for testing

```bash
$ pnpm test:setup # only needed once to download the browsers

$ pnpm test
```

playwright is cool because it gives you traces with screenshots you can go through step by step so yeah

### tested upgrade

the test suite can be used with npm-check-updates to mass upgrade the node modules and make sure stuff still (at least somewhat) works

```bash
$ pnpm tested-upgrade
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

