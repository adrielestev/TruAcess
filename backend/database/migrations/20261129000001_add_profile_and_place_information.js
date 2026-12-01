/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.alterTable('users', (table) => {
    table.string('nickname', 50).nullable();
  });

  await knex.schema.alterTable('places', (table) => {
    table.text('postal_code').nullable();
    table.text('map_url').nullable();
    table.text('price_range').nullable();
    table.text('audience').nullable();
    table.text('services').nullable();
    table.text('payment_methods').nullable();
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable('places', (table) => {
    table.dropColumn('postal_code');
    table.dropColumn('map_url');
    table.dropColumn('price_range');
    table.dropColumn('audience');
    table.dropColumn('services');
    table.dropColumn('payment_methods');
  });

  await knex.schema.alterTable('users', (table) => {
    table.dropColumn('nickname');
  });
}
