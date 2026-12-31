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

and these branches, also without a pull request yet:

- Study panel: `feat/study-details-empty-tab-text` (`detailView.emptyTabText`),
  `feat/study-details-label-transform` (`detailView.labelTransform`), `fix/study-details-link-list-size`,
  `feat/download-all-max-size` (`exportToWorkspace.maxDownloadAllSize`), `feat/download-all-zip-section`
  (`params.zipFilenameSection`), `fix/discovery-download-list-narrow` (download buttons on a phone)
- Discovery table: `feat/discovery-filter-summary` (`tableConfig.showFilterSummary`; on every tab since `feat/lamp-review-2`),
  `feat/discovery-grow-with-page` (`tableConfig.growWithPage`), `feat/discovery-tag-reset`,
  `fix/discovery-natural-sort`, `fix/discovery-row-checkboxes` (`tableConfig.selectableRows`),
  `fix/discovery-row-zone`, `fix/discovery-toolbar-wrap`, `feat/lamp-review-2` (`nameSingular` of an aggregation,
  `studyNotLoadedMessage`, `tagSearchDropdown.alsoMatches`, filter values only of studies the user may see, no study id in the address after
  closing a study)
- Pages: `fix/discovery-permalink` (`/Discovery/<id>` opens the tab and panel of the data set),
  `feat/route-not-found` (`notFound` of a route in `authz.json`), `fix/top-bar-dividers`

`package.json` refers to it with `file:`; the Dockerfiles copy `vendor/` before `npm ci`. The other
`@gen3/*` packages come from npm at the same version.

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
