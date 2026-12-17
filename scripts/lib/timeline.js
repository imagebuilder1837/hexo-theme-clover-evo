'use strict';

exports.validate = function (post) {
  if (post.home !== undefined) {
    throw new Error(`${post.source}: replace home with timeline (applies to both homepage and Atom)`);
  }
  if (post.draft === true) {
    throw new Error(`${post.source}: replace draft: true with published: false for drafts or timeline: false for published posts`);
  }
  if (post.timeline !== undefined && typeof post.timeline !== 'boolean') {
    throw new Error(`${post.source}: timeline must be a boolean`);
  }
};

exports.includes = post => post.timeline !== false;
