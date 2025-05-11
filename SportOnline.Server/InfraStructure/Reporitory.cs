using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using sportOnline.Infrastructure;
using SportOnline.Server.Models;
using System.Data;
using System.Linq.Expressions;
using System.Web.Helpers;
using TicketManagement.Infrastructure.Filter;


namespace SportOnline.Infrastructure
{
    public class Repository<T> where T : class
    {
        //private static readonly Logger Logger = LogManager.GetLogger(typeof(Repository<T>).FullName);

        private readonly SportTotalContext _context;

        public Repository(SportTotalContext context)
        {
            _context = context ?? throw new ArgumentNullException(nameof(context));
        }
        public static (List<T>, int, int, int) GetList(PaginationFilter? filter = null, Expression<Func<T, bool>>? predicate = null, string sortExpression = null, SortDirection sortDirection = SortDirection.Ascending)
        {
            try
            {
                using (var entities = new SportTotalContext())
                {
                    var validFilter = filter == null ? new PaginationFilter() : new PaginationFilter(filter.PageNumber, filter.PageSize);
                    IQueryable<T> getData = entities.Set<T>();
                    var total = getData.Count();
                    var totalPages = ((double)total / (double)validFilter.PageSize);
                    int roundedTotalPages = Math.Ceiling(totalPages).ChangeType<int>();
                    int filteredCount = total;
                    if (!string.IsNullOrEmpty(sortExpression))
                        getData.OrderBy(sortExpression + " " + sortDirection);
                    var prepareList = (predicate == null ? getData : getData.Where(predicate)).Skip((validFilter.PageNumber - 1) * validFilter.PageSize).Take(validFilter.PageSize).ToList();
                    filteredCount = prepareList.Count;
                    (List<T> Result, int TotalRecord, int RoundedTotalPages, int FilteredCount) result = (Result: prepareList, TotalRecord: total, RoundedTotalPages: roundedTotalPages, FilteredCount: filteredCount);
                    return result;
                }
            }
            catch (Exception exception)
            {
                //LogException(exception);
                throw;
            }
        }

        public static (IEnumerable<T>, int, int, int) GetListExtendedWithPaging(PaginationFilter? filter = null, Expression<Func<T, bool>> predicate = null, string sortExpression = null, SortDirection sortDirection = SortDirection.Ascending, string[] includes = null)
        {
            using (var entities = new SportTotalContext())
            {
                var validFilter = new PaginationFilter(filter.PageNumber, filter.PageSize);
                IQueryable<T> getData = entities.Set<T>();
                var total = getData.Count();
                var totalPages = ((double)total / (double)validFilter.PageSize);
                int roundedTotalPages = Math.Ceiling(totalPages).ChangeType<int>();
                int filteredCount = total;
                if (includes != null)
                    includes.ForEach(i => getData = getData.Include(i));
                if (!string.IsNullOrEmpty(sortExpression))
                    getData = getData.OrderBy(sortExpression + " " + sortDirection);
                var prepareList = (predicate == null ? getData : getData.Where(predicate)).Skip((validFilter.PageNumber - 1) * validFilter.PageSize).Take(validFilter.PageSize).ToList();
                filteredCount = prepareList.Count;
                (IEnumerable<T> Result, int TotalRecord, int RoundedTotalPages, int FilteredCount) result = (Result: prepareList, TotalRecord: total, RoundedTotalPages: roundedTotalPages, FilteredCount: filteredCount);
                return result;
            }
        }
        public static IEnumerable<TResult> GetSelectiveList<TResult>(Func<T, TResult> selector, Expression<Func<T, bool>> predicateExpression, string predicate, string sortExpression = null, SortDirection sortDirection = SortDirection.Ascending)
        {
            using (var entities = new SportTotalContext())
            {
                IQueryable<T> result = entities.Set<T>();
                if (!string.IsNullOrEmpty(sortExpression))
                    result = result.OrderBy(sortExpression + " " + sortDirection);
                if (predicateExpression != null)
                    result = result.Where(predicateExpression);
                return (predicate == null ? result : result.Where(predicate)).Select(selector).ToList();
            }
        }
        public static List<TResult> GetSelectiveList<TResult>(Func<T, TResult> selector, Expression<Func<T, bool>> predicate = null)
        {
            try
            {
                using (var entities = new SportTotalContext())
                    return (predicate == null ? entities.Set<T>() : entities.Set<T>().Where(predicate)).Select(selector).ToList();
            }
            catch (Exception exception)
            {
                //LogException(exception);
                throw;
            }
        }

        public static List<TResult> GetSelectiveList<TResult>(Func<T, TResult> selector, string predicate, string sortExpression = null, SortDirection sortDirection = SortDirection.Ascending)
        {
            try
            {
                using (var entities = new SportTotalContext())
                {
                    IQueryable<T> result = entities.Set<T>();
                    if (!string.IsNullOrEmpty(sortExpression))
                        result = result.OrderBy(sortExpression + " " + sortDirection);
                    return (predicate == null ? result : result.Where(predicate)).Select(selector).ToList();
                }
            }
            catch (Exception exception)
            {
                //LogException(exception);
                throw;
            }
        }

        public static (List<TResult>, int, int, int) GetSelectiveListWithPaging<TResult>(Func<T, TResult> selector, PaginationFilter filter, Expression<Func<T, bool>> predicate = null, string sortExpression = null, SortDirection sortDirection = SortDirection.Ascending)
        {
            try
            {
                var validFilter = new PaginationFilter(filter.PageNumber, filter.PageSize);
                using (var entities = new SportTotalContext())
                {
                    IQueryable<T> getData = entities.Set<T>();
                    var total = (predicate == null ? getData.Count() : getData.Where(predicate).Count());
                    //var total = getData.Count();
                    var totalPages = ((double)total / (double)validFilter.PageSize);
                    int roundedTotalPages = Math.Ceiling(totalPages).ChangeType<int>();
                    int filteredCount = total;
                    if (!string.IsNullOrEmpty(sortExpression))
                        getData = getData.OrderBy(sortExpression + " " + sortDirection);
                    var prepareList = (predicate == null ? getData : getData.Where(predicate)).Select(selector).Skip((validFilter.PageNumber - 1) * validFilter.PageSize).Take(validFilter.PageSize).ToList();
                    filteredCount = prepareList.Count;
                    (List<TResult> Result, int TotalRecord, int RoundedTotalPages, int FilteredCount) result = (Result: prepareList, TotalRecord: total, RoundedTotalPages: roundedTotalPages, FilteredCount: filteredCount);
                    return result;
                }
            }
            catch (Exception exception)
            {
                //LogException(exception);
                throw;
            }
        }

        public static IEnumerable<T> GetListExtended(Expression<Func<T, bool>> predicate = null, string sortExpression = null, SortDirection sortDirection = SortDirection.Ascending, string[] includes = null)
        {
            using (var entities = new SportTotalContext())
            {
                IQueryable<T> result = entities.Set<T>();
                if (includes != null)
                    includes.ForEach(i => result = result.Include(i));
                if (!string.IsNullOrEmpty(sortExpression))
                    result = result.OrderBy(sortExpression + " " + sortDirection);
                return (predicate == null ? result : result.Where(predicate)).ToList();
            }
        }
        public static IEnumerable<T> GetListExtended(string predicate = null, string sortExpression = null, SortDirection sortDirection = SortDirection.Ascending, string[] includes = null)
        {
            using (var entities = new SportTotalContext())
            {
                IQueryable<T> result = entities.Set<T>();
                if (includes != null)
                    includes.ForEach(i => result = result.Include(i));
                if (!string.IsNullOrEmpty(sortExpression))
                    result = result.OrderBy(sortExpression + " " + sortDirection);
                return (predicate == null ? result : result.Where(predicate)).ToList();
            }
        }


        public static T GetItemById(long id)
        {
            try
            {
                using (var entities = new SportTotalContext())
                    return entities.Set<T>().Find(id);
            }
            catch (Exception exception)
            {
                //LogException(exception);
                throw;
            }
        }
        public static T GetLast(Expression<Func<T, bool>> predicate = null)
        {
            try
            {
                using (var entities = new SportTotalContext())
                {
                    var record = (predicate is null ? entities.Set<T>().OrderBy("Id DESC") : entities.Set<T>().OrderBy("Id DESC").Where(predicate)).Take<T>(1).ToList();
                    return record.Any() ? record[0] : null;
                }
            }
            catch (Exception exception)
            {
                //LogException(exception);
                throw;
            }
        }


        public static T SaveItem(T item, EntityState state, bool makeLog = true)
        {
            try
            {
                if (state == EntityState.Modified || state == EntityState.Added)
                    GeneralValidation(item);
                using (var entities = new SportTotalContext())
                {
                    entities.Entry(item).State = state;
                    int result = entities.SaveChanges();
                    //if (result == 1 && makeLog)
                    //    LogModification(item, state, entities);
                }
                return item;
            }
            catch (Exception exception)
            {
                //LogException(exception);
                throw;
            }
        }

        public static void GeneralValidation(T item)
        {
            item.GetPropertiesInfo().Where(i => i.PropertyType == typeof(string)).ForEach(i =>
            {
                object value = item.GetProperty(i.Name);
                if (value != null)
                    item.SetProperty(i.Name, Extensions.RemoveArabicEncoding((string)value));
            });
        }

        public static T InsertItem(T item)
        {
            return SaveItem(item, EntityState.Added);
        }

        public static T UpdateItem(T item)
        {
            return SaveItem(item, EntityState.Modified);
        }
        public static void UpdateRange(IEnumerable<T> entities)
        {
            var context = new SportTotalContext();
            entities.ForEach(entity => context.Entry(entity).State = EntityState.Modified);

            context.SaveChanges();
        }
        public static T DeleteItem(T item)
        {
            return SaveItem(item, EntityState.Deleted);
        }

        public static IEnumerable<T> ExecuteProcedure(string procedureName, params SqlParameter[] parameters)
        {
            using (var entities = new SportTotalContext())
            {
                IQueryable<T> execResult = (entities.Set<T>().FromSqlRaw("EXEC " + procedureName, parameters));
                return execResult.ToList();
            }
        }
        public static IEnumerable<T> ExecuteStoredProcedure(string storedProcedureName, SqlParameter[] parameters)
        {
            IConfigurationRoot configuration = new ConfigurationBuilder()
                       .SetBasePath(AppDomain.CurrentDomain.BaseDirectory)
                       .AddJsonFile("appsettings.json")
                       .Build();
            var _connectionString = configuration.GetConnectionString("SqlServerConnection");
            using (SqlConnection connection = new SqlConnection(_connectionString))
            {
                connection.Open();

                using (SqlCommand command = new SqlCommand(storedProcedureName, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddRange(parameters);

                    using (SqlDataReader reader = command.ExecuteReader())
                    {
                        var resultList = new List<T>();

                        while (reader.Read())
                        {
                            T result = MapReaderToModel<T>(reader);
                            resultList.Add(result);
                        }

                        return resultList;
                    }
                }
            }
        }
        private static T MapReaderToModel<T>(SqlDataReader reader)
        {
            var properties = typeof(T).GetProperties();

            var result = Activator.CreateInstance<T>();

            foreach (var property in properties)
            {
                var propertyName = property.Name;
                //var hasColumn = reader.GetSchemaTable().Columns.Contains(propertyName);

                if (!reader.IsDBNull(reader.GetOrdinal(propertyName)))
                {
                    var value = reader[propertyName];
                    property.SetValue(result, value, null);
                }
            }

            return result;
        }

        public static void ExecuteCommand(Action<SportTotalContext> command)
        {
            using (var entities = new SportTotalContext())
            {
                command(entities);
            }
        }
        public static string? GetTableName()
        {
            using (var entities = new SportTotalContext())
            {
                var entityTypes = entities.Model.GetEntityTypes();
                var entityTypeOfFooBar = entityTypes.First(t => t.ClrType == typeof(T));
                return entityTypeOfFooBar?.GetTableName();
            }
        }
        //private static void LogException(Exception ex)
        //{
        //    var logger = LogManager.GetLogger("ExceptionLogDatabase");

        //    logger.Error(ex, $"An exception occurred in the Repository<{typeof(T).Name}>.");
        //}
    }

    public class EntityXmlIgnoreAttribute : Attribute
    {
    }
}