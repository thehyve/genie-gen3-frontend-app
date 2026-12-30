# vendor

`gen3-frontend-0.13.13-genie-<commit>.tgz` is `@gen3/frontend` built from branch
`genie/integration` of the fork `pvannierop/gen3-frontend-framework`, at `<commit>`:
upstream `develop` (0.13.13) with these open pull requests merged in:

- uc-cdis/gen3-frontend-framework#973: `dataDownloadList` reads the files from its own `field`;
  `params.enableDownloadAllFiles`
- uc-cdis/gen3-frontend-framework#978: `tagSearchDropdown.defaultOpen` and `defaultSelectedTags`
- uc-cdis/gen3-frontend-framework#984: Discovery search matches whole words, all of them
- uc-cdis/gen3-frontend-framework#997: the dialog of a finished sower job gets the download link, so its
  Download button works
- uc-cdis/gen3-frontend-framework#1000: `params.showFileSize` and `params.compact` of a `dataDownloadList`
- branch `feat/discovery-sort-order` (no pull request yet): `tableConfig.sortOrderField`, the Discovery rows
  follow the number in each record's `sort_order`
- branch `feat/top-bar-account-link` (no pull request yet): `topBar.accountLink`, `false` shows the user name
  as plain text instead of a link to the Profile page

`package.json` refers to it with `file:`; the Dockerfiles copy `vendor/` before `npm ci`. The other
`@gen3/*` packages come from npm at the same version.

The present tarball is not from `genie/integration` itself yet, but from the local branch
`genie/integration-0.13.13`, which is to become it.

Rebuild after a change on the branch:

```sh
cd ../gen3-frontend-framework            # on genie/integration
npm ci && npm run build:pkg
cd packages/frontend && npm pack --pack-destination /tmp
cp /tmp/gen3-frontend-0.13.13.tgz \
  ../../../genie-hen3-frontend-app/vendor/gen3-frontend-0.13.13-genie-$(git rev-parse --short=8 HEAD).tgz
cd ../../../genie-hen3-frontend-app      # remove the old tarball, then:
npm install --save-exact @gen3/frontend@file:vendor/gen3-frontend-0.13.13-genie-<commit>.tgz
```

Once a `@gen3/frontend` release contains all of them, go back to the npm version and delete
`vendor/`.
